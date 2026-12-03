import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';
import type { IRCodeConfig } from '../IRCode.js';

/**
 * Obtain the component's configuration
 */
export default async function GetConfig(channel: RpcChannel, id: number): Promise<ResponseSuccessFrame<IRCodeConfig>> {
  const requestFrame = createRequestFrame('IRCode.GetConfig', { id });
  return channel.sendRequestFrame(requestFrame);
}
