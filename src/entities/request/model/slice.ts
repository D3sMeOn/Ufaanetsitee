import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ConnectionRequest {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  serviceType: 'internet' | 'tv' | 'video' | 'smart_home';
  status: 'new' | 'processing' | 'completed';
  createdAt: string;
}

interface RequestState {
  requests: ConnectionRequest[];
}

const initialState: RequestState = {
  requests: [
    { id: '1', fullName: 'Иванов Иван', email: 'ivan@mail.ru', phone: '89001112233', address: 'Уфа, пр. Октября 1', serviceType: 'internet', status: 'completed', createdAt: '2026-05-10T10:00:00.000Z' },
    { id: '2', fullName: 'Петров Петр', email: 'petr@mail.ru', phone: '89004445566', address: 'Уфа, ул. Ленина 10', serviceType: 'tv', status: 'processing', createdAt: '2026-05-15T12:00:00.000Z' },
    { id: '3', fullName: 'Сидорова Анна', email: 'anna@mail.ru', phone: '89007778899', address: 'Уфа, ул. Мира 5', serviceType: 'video', status: 'new', createdAt: '2026-05-20T09:00:00.000Z' },
  ],
};

export const requestSlice = createSlice({
  name: 'request',
  initialState,
  reducers: {
    addRequest: (state, action: PayloadAction<Omit<ConnectionRequest, 'id' | 'createdAt' | 'status'>>) => {
      const newRequest: ConnectionRequest = {
        ...action.payload,
        id: Math.random().toString(36).substr(2, 9),
        status: 'new',
        createdAt: new Date().toISOString(),
      };
      state.requests.unshift(newRequest);
    },
    updateStatus: (state, action: PayloadAction<{ id: string; status: ConnectionRequest['status'] }>) => {
      const request = state.requests.find(r => r.id === action.payload.id);
      if (request) request.status = action.payload.status;
    },
    deleteRequest: (state, action: PayloadAction<string>) => {
      state.requests = state.requests.filter(r => r.id !== action.payload);
    }
  },
});

export const { addRequest, updateStatus, deleteRequest } = requestSlice.actions;
export default requestSlice.reducer;
