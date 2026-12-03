import { type AllowedPrimitives, ComponentWithId } from '../Component.js';
import GetConfig from './IRCode/GetConfig.js';
import GetStatus from './IRCode/GetStatus.js';
import SetConfig from './IRCode/SetConfig.js';
import Emit, { type IRCodeEmitParams } from './IRCode/Emit.js';
import type { RpcChannel } from '../../rpc/channel/RpcChannel.js';
import type { NotificationEventParam, ResponseSuccessFrame } from '../../rpc/Rpc.js';
import type ShellyLocalDevice from '../../local/LocalDevice.js';
import type { ComponentMethod } from './Shelly/ListMethods.js';
import type { RecursivePartial } from '../../util.js';
import type ShellyApp from '../../../app.js';

export type IRCodeConfig = {
  /** Identifier of the component instance */
  id: number;
  /**
   * Name of the component instance.
   *
   * name length should not exceed 64 chars
   */
  name: string;
  /**
   * What the code does (e.g., "power_on", "volume_up").
   *
   * function length should not exceed 64 chars.
   *
   * Optional, set to null to clear.
   */
  function?: string | null;
  /**
   * Id of the parent IRDevice
   */
  device_id: number;
  /**
   * Carrier frequency in Hz.
   *
   * Accepted range: [20000..60000].
   * Default: 38000
   */
  freq: number;
  /**
   * Stored IR signal as signed pulse durations in microseconds.
   *
   * Positive values are marks (carrier on), negative values are spaces (carrier off).
   * Same format as IR.EmitRaw.
   */
  timings: number[];
};

export type IRCodeStatus = {
  /** Identifier of the component instance */
  id: number;
  /**
   * Unique identifier of the IR code (UUID).
   *
   * Generated when the IR code is created and never reused:
   * a new IR code gets a new uid even when it gets the id of a deleted one.
   * null for IR codes stored by an older firmware version
   */
  uid: string | null;
  /** Number of symbols in the stored IR code */
  symbols: number;
};

export type IRCodeHomeySettings = {
  'IRCode:freq': number;
};

/**
 * IRCode components store individual IR signals and can transmit them on demand. Each IRCode belongs to a parent IRDevice.
 *
 * IRCode instances are identified with ircode:<id> where <id> is in the dynamic range (200-299).
 */
export default class IRCode extends ComponentWithId<'IRCode', IRCodeStatus, IRCodeConfig, IRCodeHomeySettings> {
  protected _SetConfig = SetConfig;
  protected _GetConfig = GetConfig;
  protected _GetStatus = GetStatus;
  public readonly namespace = 'IRCode';
  public static readonly uiName = 'IR Code';
  public static readonly key = 'ircode';

  public async Emit(channel: RpcChannel, params?: IRCodeEmitParams): Promise<ResponseSuccessFrame<null>> {
    return Emit(channel, this.id, params);
  }

  public async registerHomeyDevice(
    homeyDevice: ShellyLocalDevice,
    _methods: ComponentMethod<'IRCode'>[],
  ): Promise<string[]> {
    const componentCapabilities: string[] = [];

    const buttonCapability = `button.ircode.${this.id}`;
    componentCapabilities.push(buttonCapability);
    homeyDevice.registerCapabilityListener(buttonCapability, async () => {
      await this.Emit(this.device.getChannel());
    });

    await homeyDevice.setCapabilityOptions(buttonCapability, {
      title: this.config.name,
    });

    componentCapabilities.push('hidden.has_ircode');

    return componentCapabilities;
  }

  public async onStatusUpdate(_homeyDevice: ShellyLocalDevice, _status: Partial<IRCodeStatus>): Promise<void> {}

  public async onConfigUpdate(homeyDevice: ShellyLocalDevice, config: IRCodeConfig): Promise<void> {
    const newSettings: RecursivePartial<IRCodeHomeySettings, AllowedPrimitives> = {};

    if (config.freq !== undefined) {
      newSettings['IRCode:freq'] = config.freq;
    }

    await homeyDevice.setComponentSettings(this.namespace, this.id, newSettings);
  }

  public async handleEvent(event: NotificationEventParam): Promise<void> {
    if (event.event === 'emit') {
      // ignore
      return;
    }
    return super.handleEvent(event);
  }

  public async handleSettings(
    _homeyDevice: ShellyLocalDevice,
    { changedKeys, newSettings }: SettingsEvent<IRCodeHomeySettings>,
  ): Promise<boolean> {
    const changedConfig: RecursivePartial<IRCodeConfig, AllowedPrimitives> = {};

    if (changedKeys.includes('IRCode:freq')) {
      changedConfig.freq = newSettings['IRCode:freq'];
    }

    if (Object.keys(changedConfig).length <= 0) {
      return false;
    }

    const result = await this.SetConfig(this.device.getChannel(), { config: changedConfig });
    return result.result.restart_required;
  }

  public static registerFlowCards(app: ShellyApp): void {
    const getIRCodes = (device: ShellyLocalDevice): IRCode[] => {
      if (device.virtualDevice === undefined) {
        return [];
      }

      return [...device.virtualComponents.values()].filter(component => component instanceof IRCode);
    };

    const autoCompleteListener = (
      query: string,
      { device }: { device: ShellyLocalDevice },
    ): { name: string; id: string }[] => {
      return getIRCodes(device)
        .map(irCode => ({
          name: irCode.config.name,
          id: irCode.getComponentKey(),
        }))
        .filter(irCode => irCode.name.toLowerCase().includes(query.trim().toLowerCase()));
    };

    app.homey.flow
      .getActionCard('shelly_emit_ircode')
      .registerArgumentAutocompleteListener('component', autoCompleteListener)
      .registerRunListener(
        (cardArgs: {
          device: ShellyLocalDevice;
          component: { name: string; id: string };
          sends?: number;
          after?: number;
        }) => {
          const componentKey = cardArgs.component.id;
          const component = cardArgs.device.virtualComponents.get(componentKey) as IRCode | undefined;
          if (component === undefined) {
            throw new Error(app.homey.__('error.component_not_found', { component: componentKey }));
          }
          const channel = cardArgs.device.virtualDevice?.getChannel();
          if (channel === undefined) {
            throw new Error(app.homey.__('error.host_unreachable'));
          }
          return component.Emit(channel, { sends: cardArgs.sends, after: cardArgs.after });
        },
      );
  }
}
