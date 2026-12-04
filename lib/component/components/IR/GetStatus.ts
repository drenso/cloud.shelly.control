import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';
import type { IRStatus } from '../IR.js';

/**
 * Obtain the component's status
 */
export default async function GetStatus(channel: RpcChannel): Promise<ResponseSuccessFrame<IRStatus>> {
  const requestFrame = createRequestFrame('IR.GetStatus');
  return channel.sendRequestFrame(requestFrame);
}
