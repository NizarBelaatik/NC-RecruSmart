import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as candidatService from '@/services/candidatervice';

interface CandidatState {
  profil: any | null;
  profils: any[];
  cvUrl: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: CandidatState = {
  profil: null,
  profils: [],
  cvUrl: null,
  loading: false,
  error: null,
};

export const fetchProfil = createAsyncThunk('candidat/profil', async (_, { rejectWithValue }) => {
  try {
    const res = await candidatService.getProfil();
    return res;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || err.message);
  }
});

export const updateProfil = createAsyncThunk('candidat/updateProfil', async (payload: any, { rejectWithValue }) => {
  try {
    await candidatService.updateProfil(payload);
    return payload;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || err.message);
  }
});

export const uploadCv = createAsyncThunk('candidat/uploadCv', async (file: File, { rejectWithValue }) => {
  try {
    const res = await candidatService.uploadCv(file);
    return res.cvUrl;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || err.message);
  }
});

export const updateCv = createAsyncThunk('candidat/updateCv', async (file: File, { rejectWithValue }) => {
  try {
    const res = await candidatService.updateCv(file);
    return res.cvUrl;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || err.message);
  }
});

export const candidature = createAsyncThunk('candidat/candidature', async (offreId: string, { rejectWithValue }) => {
  try {
    await candidatService.candidature(offreId);
    return offreId;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || err.message);
  }
});

export const remplirCv = createAsyncThunk('candidat/remplirCv', async (payload: any, { rejectWithValue }) => {
  try {
    await candidatService.remplirCv(payload);
    return payload;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || err.message);
  }
});

export const fetchAllProfils = createAsyncThunk('candidat/fetchAllProfils', async (_, { rejectWithValue }) => {
  try {
    const res = await candidatService.getAllProfils();
    return res;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || err.message);
  }
});

export const fetchProfilById = createAsyncThunk('candidat/fetchProfilById', async (id: string, { rejectWithValue }) => {
  try {
    const res = await candidatService.getProfilById(id);
    return res;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || err.message);
  }
});

const candidatSlice = createSlice({
  name: 'candidat',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfil.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProfil.fulfilled, (state, action) => {
        state.loading = false;
        state.profil = action.payload;
      })
      .addCase(fetchProfil.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(updateProfil.fulfilled, (state, action) => {
        state.profil = { ...state.profil, ...action.payload };
      })
      .addCase(uploadCv.fulfilled, (state, action) => {
        state.cvUrl = action.payload;
      })
      .addCase(updateCv.fulfilled, (state, action) => {
        state.cvUrl = action.payload;
      })
      .addCase(fetchAllProfils.fulfilled, (state, action) => {
        state.profils = action.payload;
      })
      .addCase(fetchProfilById.fulfilled, (state, action) => {
        state.profil = action.payload;
      });
  },
});

export default candidatSlice.reducer;