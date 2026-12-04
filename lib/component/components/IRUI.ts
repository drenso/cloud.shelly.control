import { ComponentWithoutId } from '../Component.js';
import GetConfig from './IRUI/GetConfig.js';
import SetConfig from './IRUI/SetConfig.js';
import GetStatus from './IRUI/GetStatus.js';
import type { ComponentMethod } from './Shelly/ListMethods.js';
import type ShellyLocalDevice from '../../local/LocalDevice.js';

export type IRUIStatus = Record<never, never>;

export type IRUIConfig = {
  /** LED indications of IR code actions */
  indications: {
    /** LED indication when learning of an IR code starts */
    learning_started: LEDIndication;
    /** LED indication when a learned IR code is saved */
    code_saved: LEDIndication;
    /** LED indication when learning of an IR code times out */
    learning_timeout: LEDIndication;
    /** LED indication when learning of an IR code is stopped by the user */
    learning_stopped: LEDIndication;
    /** LED indication when an IRUI code is emitted */
    code_emitted: LEDIndication;
  };
};

export type LEDIndication = {
  /** Enable or disable the LED indication */
  enable: boolean;
  /** Value for brightness [1-100] */
  brightness: number;
  /** Red, Green, Blue [r,g,b] level 0..255 */
  rgb: [number, number, number];
};

export type IRUIHomeySettings = Record<never, never>;

/**
 * The IR_UI component handles the settings of a Shelly IR Controller Gen4 device's LED indications of IR code actions.
 */
export default class IRUI extends ComponentWithoutId<'IRUI', IRUIStatus, IRUIConfig, IRUIHomeySettings> {
  protected readonly _SetConfig = SetConfig;
  protected readonly _GetConfig = GetConfig;
  protected readonly _GetStatus = GetStatus;
  public readonly namespace = 'IRUI';
  public static readonly uiName = 'IR User Interface';
  public static readonly key = 'ir_ui';

  public async registerHomeyDevice(
    _homeyDevice: ShellyLocalDevice,
    _methods: ComponentMethod<'IRUI'>[],
  ): Promise<string[]> {
    return [];
  }

  public async onStatusUpdate(_homeyDevice: ShellyLocalDevice, _status: IRUIStatus): Promise<void> {}

  public async onConfigUpdate(_homeyDevice: ShellyLocalDevice, _config: IRUIConfig): Promise<void> {}
}
