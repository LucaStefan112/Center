export interface Response<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface PaginationParams {
  skip?: number;
  take?: number;
}
