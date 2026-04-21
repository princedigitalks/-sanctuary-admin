'use client';

import React from 'react';
import { AppointmentsListComponent } from '@/components/appointments/appointments-list';

export default function CompletedAppointmentsPage() {
  return <AppointmentsListComponent defaultStatus="Completed" isLocked />;
}
