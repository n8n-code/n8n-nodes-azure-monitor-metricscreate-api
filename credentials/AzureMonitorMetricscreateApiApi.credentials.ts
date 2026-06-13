import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureMonitorMetricscreateApiApi implements ICredentialType {
        name = 'N8nDevAzureMonitorMetricscreateApiApi';

        displayName = 'Azure Monitor Metricscreate API';

        icon: Icon = { light: 'file:../nodes/AzureMonitorMetricscreateApi/azure-monitor-metricscreate-api.png', dark: 'file:../nodes/AzureMonitorMetricscreateApi/azure-monitor-metricscreate-api.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Monitor Metricscreate API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
