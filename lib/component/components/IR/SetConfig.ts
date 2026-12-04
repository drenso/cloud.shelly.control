import type { RpcChannel } from '../../../rpc/channel/RpcChannel.js';
import { createRequestFrame, type ResponseSuccessFrame } from '../../../rpc/Rpc.js';
import type { RecursivePartial } from '../../../util.js';
import type { AllowedPrimitives } from '../../Component.js';
import type { IRConfig } from '../IR.js';

export type IRSetConfigParams = {
  config: RecursivePartial<IRConfig, AllowedPrimitives>;
};

export type IRSetConfigResponse = {
  restart_required: boolean;
};

/**
 * Update the component's configuration
 */
export default async function SetConfig(
  channel: RpcChannel,
  params: IRSetConfigParams,
): Promise<ResponseSuccessFrame<IRSetConfigResponse>> {
  const requestFrame = createRequestFrame('IR.SetConfig', params);
  return channel.sendRequestFrame(requestFrame);
}
