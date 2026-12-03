import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';

export type IRCodeEmitParams = {
  /**
   * Total number of transmissions (1 = send once).
   *
   * Accepted range: [1..10].
   * Optional, default: 1
   */
  sends?: number;
  /**
   * Delay in seconds before the first transmission and between repeats.
   *
   * Accepted range: [0..10].
   * Optional, default: 0
   */
  after?: number;
};
/**
 * Update the component's configuration
 */
export default async function SetConfig(
  channel: RpcChannel,
  id: number,
  params?: IRCodeEmitParams,
): Promise<ResponseSuccessFrame<null>> {
  const requestFrame = createRequestFrame('IRCode.Emit', { ...params, id });
  return channel.sendRequestFrame(requestFrame);
}
