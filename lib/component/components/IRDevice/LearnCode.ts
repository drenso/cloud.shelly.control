import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';

export type IRDeviceLearnCodeParams = {
  /**
   * Name for the new code (e.g., "power", "vol_up").
   *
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
   * Learning timeout in seconds.
   *
   * Accepted range: [1..30].
   * default: 15
   */
  timeout?: number;
};

/**
 * Update the component's configuration
 */
export default async function LearnCode(
  channel: RpcChannel,
  id: number,
  params: IRDeviceLearnCodeParams,
): Promise<ResponseSuccessFrame<null>> {
  const requestFrame = createRequestFrame('IRDevice.LearnCode', { ...params, id });
  return channel.sendRequestFrame(requestFrame);
}
