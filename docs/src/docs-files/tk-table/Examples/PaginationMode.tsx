import { ITableColumn } from '@takeoff-ui/core';
import { TkRadio, TkRadioGroup, TkTable } from '@takeoff-ui/react';
import FeatureDemo from '../../../components/FeatureDemo';
import React, { useState } from 'react';
import { data } from './data';

const column: ITableColumn[] = [
  { field: 'id', header: 'Id' },
  { field: 'name', header: 'Name' },
  { field: 'category', header: 'Category' },
  { field: 'quantity', header: 'Quantity' },
];

const Example = () => {
  const [mode, setMode] = useState<'compact' | 'compact-expanded'>('compact');

  return (
    <div className="p-2">
      <div className="mb-4">
        <TkRadioGroup value={mode} onTkChange={e => setMode(e.detail)}>
          <TkRadio label="Compact" value="compact" />
          <TkRadio label="Compact Expanded" value="compact-expanded" />
        </TkRadioGroup>
      </div>
      <TkTable columns={column} data={data} paginationMethod="client" rowsPerPage={5} paginationMode={mode} />
    </div>
  );
};

const PaginationMode = () => {
  const reactCode = `const column: ITableColumn[] = [
  { field: "id", header: "Id" },
  { field: "name", header: "Name" },
  { field: "category", header: "Category" },
  { field: "quantity", header: "Quantity" },
];

return <TkTable columns={column} data={data} paginationMethod="client" rowsPerPage={5} paginationMode="compact" />;`;

  const vueCode = `<script setup>
import { TkTable } from '@takeoff-ui/vue'

const column = [
  { field: "id", header: "Id" },
  { field: "name", header: "Name" },
  { field: "category", header: "Category" },
  { field: "quantity", header: "Quantity" },
];
</script>

<template>
  <TkTable :columns="column" :data="data" paginationMethod="client" :rowsPerPage="5" paginationMode="compact" />
</template>`;

  const angularCode = `<tk-table
  [columns]="[
    { field: 'id', header: 'Id' },
    { field: 'name', header: 'Name' },
    { field: 'category', header: 'Category' },
    { field: 'quantity', header: 'Quantity' }
  ]"
  [data]="data"
  paginationMethod="client"
  [rowsPerPage]="5"
  paginationMode="compact"
/>`;

  return <FeatureDemo demo={<Example />} reactCode={reactCode} vueCode={vueCode} angularCode={angularCode}></FeatureDemo>;
};

export default PaginationMode;
