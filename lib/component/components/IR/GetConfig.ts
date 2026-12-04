import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';
import type { IRConfig } from '../IR.js';

/**
 * Obtain the component's configuration
 */
export default async function GetConfig(channel: RpcChannel): Promise<ResponseSuccessFrame<IRConfig>> {
  const requestFrame = createRequestFrame('IR.GetConfig');
  return channel.sendRequestFrame(requestFrame);
}
