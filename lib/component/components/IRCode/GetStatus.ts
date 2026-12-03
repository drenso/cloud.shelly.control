import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';
import type { IRCodeStatus } from '../IRCode.js';

/**
 * Obtain the component's status
 */
export default async function GetStatus(channel: RpcChannel, id: number): Promise<ResponseSuccessFrame<IRCodeStatus>> {
  const requestFrame = createRequestFrame('IRCode.GetStatus', { id });
  return channel.sendRequestFrame(requestFrame);
}
