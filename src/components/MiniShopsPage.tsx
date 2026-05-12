// TODO: Implement MiniShopsPage.
//
// Goal:
//   Fetch the list of minishops from http://localhost:4000/minishops using
//   axios inside a useEffect, store them with useState, and render their
//   names. Show a "Loading..." heading while the request is in flight.
//
// Hints:
//   - import { useState, useEffect } from 'react'
//   - import axios from 'axios'
//   - Two pieces of state: one boolean for loading, one array for data.
//   - Call axios.get(...) once inside useEffect with an empty dependency array.
//   - When the response arrives, update both pieces of state.
//
// Make sure `npm run serve-json` is running in another terminal so the API
// is reachable at http://localhost:4000/minishops.

export const MiniShopsPage = () => {
  return <h2>MiniShops Page (replace me)</h2>
}
