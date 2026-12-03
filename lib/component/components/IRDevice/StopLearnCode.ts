import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';

/**
 * Update the component's configuration
 */
export default async function StopLearnCode(channel: RpcChannel, id: number): Promise<ResponseSuccessFrame<null>> {
  const requestFrame = createRequestFrame('IRDevice.StopLearnCode', { id });
  return channel.sendRequestFrame(requestFrame);
}
