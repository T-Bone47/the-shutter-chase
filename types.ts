export interface TileState {
  id: number;
  revealed: boolean;
}

export enum GameStatus {
  Idle = 'IDLE',
  Running = 'RUNNING',
  Finished = 'FINISHED',
}
