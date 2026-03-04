import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const leadsApi = createApi({
  reducerPath: 'leadsApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:5000' }),
  tagTypes: ['Leads'],
  endpoints: (builder) => ({
    getLeads: builder.query({
      query: () => '/leads',
      providesTags: ['Leads'],
    }),
    addLead: builder.mutation({
      query: (newLead) => ({
        url: '/leads',
        method: 'POST',
        body: {
          ...newLead,
          createdAt: new Date().toISOString(), 
        },
      }),
      invalidatesTags: ['Leads'],
    }),
  }),
});

export const { useGetLeadsQuery, useAddLeadMutation } = leadsApi;