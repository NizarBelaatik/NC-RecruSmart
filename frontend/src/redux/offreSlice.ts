import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as offreService from '@/services/offreService';

export interface Offre {
  _id: string;
  titre: string;
  description: string;
  entreprise?: string;
  type?: string;
  updatedAt?: string;
}

interface OffreState {
  items: Offre[];
  loading: boolean;
  error: string | null;
}

const initialState: OffreState = {
  items: [],
  loading: false,
  error: null,
};

export const fetchOffres = createAsyncThunk('offres/fetchAll', async (params: Record<string, any> | undefined, { rejectWithValue }) => {
  try {
    const res = await offreService.getAllOffres(params);
    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || err.message);
  }
});

const offreSlice = createSlice({
  name: 'offres',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOffres.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOffres.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchOffres.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default offreSlice.reducer;