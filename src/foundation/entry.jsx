import React from 'react';
import { createRoot } from 'react-dom/client';
import DesignSystem from './main';
import Library from './Library';

const params = new URLSearchParams(window.location.search);
const showMission = params.get('view') === 'mission';
document.title = showMission ? 'Foundation — Mission Edition' : 'Foundation — Design System';
createRoot(document.getElementById('root')).render(showMission ? <DesignSystem /> : <Library initialComponent={params.get('component')} />);
