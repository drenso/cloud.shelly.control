import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';

export type IREmitRawParams = {
  /**
   * List of signed pulse durations in microseconds.
   *
   * Positive values are marks (carrier on), negative values are spaces (carrier off).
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
  /**
   * Total number of transmissions (1 = send once).
   *
   * Accepted range: [1..10].
   * default: 1
   */
  sends?: number;
};

/**
 * Update the component's configuration
 */
export default async function EmitRaw(
  channel: RpcChannel,
  params: IREmitRawParams,
): Promise<ResponseSuccessFrame<null>> {
  const requestFrame = createRequestFrame('IR.EmitRaw', params);
  return channel.sendRequestFrame(requestFrame);
}
