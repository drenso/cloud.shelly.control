import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';

export type IRDeviceStoreCodeParams = {
  /**
   * Name for the new code (e.g., "power", "vol_up").
   *
   * Must be unique under the parent device.
   * name length should not exceed 64 chars.
   */
  name: string;
  /**
   * What the new code does (e.g., "power_on", "volume_up").
   *
   * See IRCode configuration.
   * function length should not exceed 64 chars.
   */
  function?: string;
  /**
   * List of signed pulse durations in microseconds.
   *
   * Positive values are marks (carrier on), negative values are spaces (carrier off).
   * Same format as IR.EmitRaw.
   *
   * Accepted length: [1..1024].
   */
  timings: number[];
  /**
   * Carrier frequency in Hz.
   *
   * Accepted range: [20000..60000].
   * default: 38000
   */
  freq?: number;
};

export type IRDeviceStoreCodeResponse = {
  id: number;
};

/**
 * Update the component's configuration
 */
export default async function StoreCode(
  channel: RpcChannel,
  id: number,
  params: IRDeviceStoreCodeParams,
): Promise<ResponseSuccessFrame<IRDeviceStoreCodeResponse>> {
  const requestFrame = createRequestFrame('IRDevice.StoreCode', { ...params, id });
  return channel.sendRequestFrame(requestFrame);
}
