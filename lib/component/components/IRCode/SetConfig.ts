import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';
import type { IRCodeConfig } from '../IRCode.js';

export type IRCodeSetConfigParams = {
  config: Partial<Omit<IRCodeConfig, 'id'>>;
};

export type IRCodeSetConfigResponse = {
  restart_required: boolean;
};

/**
 * Update the component's configuration
 */
export default async function SetConfig(
  channel: RpcChannel,
  id: number,
  params: IRCodeSetConfigParams,
): Promise<ResponseSuccessFrame<IRCodeSetConfigResponse>> {
  const requestFrame = createRequestFrame('IRCode.SetConfig', { ...params, id });
  return channel.sendRequestFrame(requestFrame);
}
