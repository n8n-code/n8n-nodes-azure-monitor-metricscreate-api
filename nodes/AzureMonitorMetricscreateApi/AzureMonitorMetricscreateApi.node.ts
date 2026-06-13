import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureMonitorMetricscreateApi implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Monitor Metricscreate API',
                name: 'N8nDevAzureMonitorMetricscreateApi',
                icon: { light: 'file:./azure-monitor-metricscreate-api.png', dark: 'file:./azure-monitor-metricscreate-api.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure metrics REST API client',
                defaults: { name: 'Azure Monitor Metricscreate API' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureMonitorMetricscreateApiApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
