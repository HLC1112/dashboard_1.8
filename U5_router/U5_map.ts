export const navigationMap: Record<string, string> = {
  'P_99_C_3': 'P_7',
  'P_99_C_4': 'P_8',
  'P_99_C_5': 'P_9',
  'P_99_C_6': 'P_16',
  'P_99_C_7': 'P_12',
  'P_99_C_8': 'P_13',
  'P_99_C_9': 'P_15',
  'P_99_C_10': 'P_17',
  'P_99_C_25': 'P_16',
  'P_99_C_31': 'P_16',
  'P_99_C_33': 'P_1',
  'P_99_C_46': 'GO_BACK',
 
};

// ✅ ADDED: A map to group pages under a primary navigation page.
// It maps a child page (key) to its parent page (value).
export const pageGroupMap: Record<string, string> = {
  'P_14': 'P_13', 
  'P_17': 'P_16', // Treat P_14 as if it were P_13 for tab highlighting.
};

// --- This part remains the same ---
export const pageToComponentMap: Record<string, string> = {};
for (const componentId in navigationMap) {
  const pageId = navigationMap[componentId];
  if (pageId && pageId !== 'GO_BACK' && pageId !== 'EXTERNAL_LINK') {
    if (!pageToComponentMap[pageId]) {
      pageToComponentMap[pageId] = componentId;
    }
  }
}