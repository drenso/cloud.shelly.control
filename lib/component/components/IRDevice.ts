import { ComponentWithId } from '../Component.js';
import GetConfig from './IRDevice/GetConfig.js';
import GetStatus from './IRDevice/GetStatus.js';
import SetConfig from './IRDevice/SetConfig.js';
import type ShellyLocalDevice from '../../local/LocalDevice.js';
import type { ComponentMethod } from './Shelly/ListMethods.js';
import type { RpcChannel } from '../../rpc/channel/RpcChannel.js';
import type { ResponseSuccessFrame } from '../../rpc/Rpc.js';
import LearnCode, { type IRDeviceLearnCodeParams } from './IRDevice/LearnCode.js';
import StopLearnCode from './IRDevice/StopLearnCode.js';
import StoreCode, { type IRDeviceStoreCodeParams, type IRDeviceStoreCodeResponse } from './IRDevice/StoreCode.js';
import DeleteCode, { type IRDeviceDeleteCodeParams } from './IRDevice/DeleteCode.js';

export type IRDeviceConfig = {
  /** Identifier of the component instance */
  id: number;
  /**
   * Device name.
   *
   * name length should not exceed 64 chars
   */
  name: string;
  /**
   * Kind of appliance the device controls (e.g., "tv", "ac", "fan").
   *
   * type length should not exceed 64 chars.
   *
   * Optional, set to null to clear.
   */
  type?: string | null;
  /**
   * Model of the device the codes are imported from (e.g., from an IR library),
   * so more codes for the same model can be imported later.
   *
   * Not changed when codes are learned, stored or deleted.
   *
   * model length should not exceed 64 chars.
   *
   * Optional, set to null to clear
   */
  model?: string | null;
};

export type IRDeviceStatus = {
  /** Identifier of the component instance */
  id: number;
  /**
   * Unique identifier of the IR device (UUID).
   *
   * Generated when the IR device is created and never reused:
   * a new IR device gets a new uid even when it gets the id of a deleted one
   */
  uid: string | null;
  /**
   * Present only during an active learning session
   */
  learning?: null | {
    /** Timestamp when learning started */
    started_at: number;
    /** Learning timeout in seconds */
    timeout: number;
    /** Name of the code being learned */
    name: string;
  };
  /**
   * Last codes of this device emitted with IRCode.Emit, most recent first.
   *
   * Up to 15 entries, the oldest is removed when a new code is emitted.
   * Empty array if no code has been emitted yet.
   */
  last_emitted: LastEmitted[];
};

export type LastEmitted = {
  /** Component identifier of the emitted IRCode */
  id: number;
  /** Function of the IRCode, null if not set */
  function: string | null;
  /** Unix timestamp of the emission (in UTC) */
  ts: number;
};

export type IRDeviceHomeySettings = Record<never, never>;

/**
 * IRDevice components represent logical remote controls. Each device can hold multiple learned codes.
 *
 * IRDevice instances are identified with irdevice:<id> where <id> is in the dynamic range (200-299).
 */
export default class IRDevice extends ComponentWithId<
  'IRDevice',
  IRDeviceStatus,
  IRDeviceConfig,
  IRDeviceHomeySettings
> {
  protected _SetConfig = SetConfig;
  protected _GetConfig = GetConfig;
  protected _GetStatus = GetStatus;
  public readonly namespace = 'IRDevice';
  public static readonly uiName = 'IR Device';
  public static readonly key = 'irdevice';

  public async LearnCode(channel: RpcChannel, params: IRDeviceLearnCodeParams): Promise<ResponseSuccessFrame<null>> {
    return LearnCode(channel, this.id, params);
  }

  public async StopLearnCode(channel: RpcChannel): Promise<ResponseSuccessFrame<null>> {
    return StopLearnCode(channel, this.id);
  }

  public async StoreCode(
    channel: RpcChannel,
    params: IRDeviceStoreCodeParams,
  ): Promise<ResponseSuccessFrame<IRDeviceStoreCodeResponse>> {
    return StoreCode(channel, this.id, params);
  }

  public async DeleteCode(channel: RpcChannel, params: IRDeviceDeleteCodeParams): Promise<ResponseSuccessFrame<null>> {
    return DeleteCode(channel, this.id, params);
  }

  public async registerHomeyDevice(
    _homeyDevice: ShellyLocalDevice,
    _methods: ComponentMethod<'IRDevice'>[],
  ): Promise<string[]> {
    const componentCapabilities: string[] = [];
    return componentCapabilities;
  }

  public async onStatusUpdate(_homeyDevice: ShellyLocalDevice, _status: Partial<IRDeviceStatus>): Promise<void> {}

  public async onConfigUpdate(_homeyDevice: ShellyLocalDevice, _config: IRDeviceConfig): Promise<void> {}
}
