export interface IAgentConfig {
  agentId: string;
  serverUrl: string;
  storage: 'indexeddb' | 'sqlite';
}

export interface ITask {
  id: string;
  description: string;
  result?: any;
}

export class AgentSDK {
  private config: IAgentConfig;
  private socket: WebSocket | null = null;
  private offlineQueue: ITask[] = [];

  constructor(config: IAgentConfig) {
    this.config = config;
    this.initStorage();
    this.connect();
    this.setupConnectivityListeners();
  }

  private initStorage() {
    console.log(`Initializing ${this.config.storage} storage...`);
    // TODO: Implement actual storage adapter
  }

  private connect() {
    this.socket = new WebSocket(`${this.config.serverUrl}/ws/agent/${this.config.agentId}/`);

    this.socket.onopen = () => {
      console.log('Connected to Orchestrator');
      this.flushOfflineQueue();
    };

    this.socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log('Received:', data);
      // TODO: Handle incoming tasks
    };

    this.socket.onclose = () => {
      console.log('Disconnected. Retrying in 5s...');
      setTimeout(() => this.connect(), 5000);
    };
  }

  private setupConnectivityListeners() {
    if (typeof window !== 'undefined') {
      window.addEventListener('online', () => {
        console.log('Online - Reconnecting...');
        this.connect();
      });
      window.addEventListener('offline', () => {
        console.log('Offline - Switching to local mode');
      });
    }
  }

  private flushOfflineQueue() {
    // TODO: Send stored tasks to server
    if (this.offlineQueue.length > 0) {
      console.log(`Flushing ${this.offlineQueue.length} tasks...`);
      // this.socket.send(...)
      this.offlineQueue = [];
    }
  }
}
