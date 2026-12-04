import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';
import type { IRUIStatus } from '../IRUI.js';

/**
 * Obtain the component's status
 */
export default async function GetStatus(channel: RpcChannel): Promise<ResponseSuccessFrame<IRUIStatus>> {
  const requestFrame = createRequestFrame('IRUI.GetStatus');
  return channel.sendRequestFrame(requestFrame);
}
