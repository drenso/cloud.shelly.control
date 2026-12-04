import { ComponentWithoutId } from '../Component.js';
import GetConfig from './IR/GetConfig.js';
import SetConfig from './IR/SetConfig.js';
import GetStatus from './IR/GetStatus.js';
import type { ComponentMethod } from './Shelly/ListMethods.js';
import type ShellyLocalDevice from '../../local/LocalDevice.js';
import type { NotificationEventParam, ResponseSuccessFrame } from '../../rpc/Rpc.js';
import type { RpcChannel } from '../../rpc/channel/RpcChannel.js';
import AddDevice, { type IRAddDeviceParams, type IRAddDeviceResponse } from './IR/AddDevice.js';
import DeleteDevice, { type IRDeleteDeviceParams } from './IR/DeleteDevice.js';
import EmitRaw, { type IREmitRawParams } from './IR/EmitRaw.js';

export type IRStatus = Record<never, never>;

export type IRConfig = {
  /**
   * Enable raw receive notifications.
   * When enabled, a raw_receive notification event is fired for every received IR signal (when not in learning mode).
   */
  raw_receive: boolean;
};

export type IRHomeySettings = Record<never, never>;

/**
 * The PLUGS_UI component handles the settings of a Shelly AZ Plug device's LEDs.
 */
export default class IR extends ComponentWithoutId<'IR', IRStatus, IRConfig, IRHomeySettings> {
  protected readonly _SetConfig = SetConfig;
  protected readonly _GetConfig = GetConfig;
  protected readonly _GetStatus = GetStatus;
  public readonly namespace = 'IR';
  public static readonly uiName = 'IR Controller';
  public static readonly key = 'ir';

  public async AddDevice(
    channel: RpcChannel,
    params: IRAddDeviceParams,
  ): Promise<ResponseSuccessFrame<IRAddDeviceResponse>> {
    return AddDevice(channel, params);
  }

  public async DeleteDevice(channel: RpcChannel, params: IRDeleteDeviceParams): Promise<ResponseSuccessFrame<null>> {
    return DeleteDevice(channel, params);
  }

  public async EmitRaw(channel: RpcChannel, params: IREmitRawParams): Promise<ResponseSuccessFrame<null>> {
    return EmitRaw(channel, params);
  }

  public async registerHomeyDevice(
    _homeyDevice: ShellyLocalDevice,
    _methods: ComponentMethod<'IR'>[],
  ): Promise<string[]> {
    return [];
  }

  public async onStatusUpdate(_homeyDevice: ShellyLocalDevice, _status: IRStatus): Promise<void> {}

  public async onConfigUpdate(_homeyDevice: ShellyLocalDevice, _config: IRConfig): Promise<void> {}

  public async handleEvent(event: NotificationEventParam): Promise<void> {
    if (event.event === 'raw_receive') {
      // ignore
      return;
    }
    return super.handleEvent(event);
  }
}
