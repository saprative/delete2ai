import json
from channels.generic.websocket import AsyncWebsocketConsumer

class AgentConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.agent_id = self.scope['url_route']['kwargs']['agent_id']
        await self.channel_layer.group_add(
            f"agent_{self.agent_id}",
            self.channel_name
        )
        await self.accept()

    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(
            f"agent_{self.agent_id}",
            self.channel_name
        )

    async def receive(self, text_data):
        data = json.loads(text_data)
        # Handle 'sync' or 'result' messages here
        if data.get('type') == 'sync_handshake':
             await self.send(text_data=json.dumps({
                'type': 'sync_ack',
                'status': 'received'
             }))
