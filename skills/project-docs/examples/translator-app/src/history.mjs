export async function deleteSelected(selection, removeRecords) {
  const submitted = [...selection];
  await removeRecords([...submitted]);
  for (const id of submitted) {
    selection.delete(id);
  }
}
