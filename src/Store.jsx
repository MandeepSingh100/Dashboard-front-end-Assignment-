
import { configureStore, createSlice } from '@reduxjs/toolkit';

// load from localStorage
const loadState = () => {
  try {
    const s = localStorage.getItem('dashboard_state_v1');
    return s ? JSON.parse(s) : null;
  } catch (e) {
    return null;
  }
};

const initialFromStorage = loadState();

const initialJSON = initialFromStorage || null;

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: initialJSON || { categories: [] },
  reducers: {
    setAll(state, action) {
      return action.payload;
    },
    addWidget(state, action) {
      const { categoryId, widget } = action.payload;
      const cat = state.categories.find(c => c.id === categoryId);
      if (cat) {
        cat.widgets.push(widget);
      }
    },
    removeWidget(state, action) {
      const { categoryId, widgetId } = action.payload;
      const cat = state.categories.find(c => c.id === categoryId);
      if (cat) {
        cat.widgets = cat.widgets.filter(w => w.id !== widgetId);
      }
    },
    toggleWidgetInCategory(state, action) {
      const { categoryId, widgetId, checked } = action.payload;
      const cat = state.categories.find(c => c.id === categoryId);
      if (!cat) return;
      if (checked) {
        // add placeholder widget if not exists
        if (!cat.widgets.find(w => w.id === widgetId)) {
          cat.widgets.push({ id: widgetId, name: 'Imported widget', text: '...' });
        }
      } else {
        cat.widgets = cat.widgets.filter(w => w.id !== widgetId);
      }
    }
  }
});

const { actions, reducer } = dashboardSlice;

const store = configureStore({
  reducer: {
    dashboard: reducer
  }
});

// subscribe to save to localStorage
store.subscribe(() => {
  const state = store.getState().dashboard;
  try {
    localStorage.setItem('dashboard_state_v1', JSON.stringify(state));
  } catch(e) {}
});

export const { setAll, addWidget, removeWidget, toggleWidgetInCategory } = actions;
export default store;
