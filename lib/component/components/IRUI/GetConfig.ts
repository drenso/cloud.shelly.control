import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';
import type { IRUIConfig } from '../IRUI.js';

/**
 * Obtain the component's configuration
 */
export default async function GetConfig(channel: RpcChannel): Promise<ResponseSuccessFrame<IRUIConfig>> {
  const requestFrame = createRequestFrame('IRUI.GetConfig');
  return channel.sendRequestFrame(requestFrame);
}
