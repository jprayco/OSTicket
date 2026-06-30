declare var bootstrap: any;

export function closeModal(modalId: string) {
  const modalEl = document.getElementById(modalId);
  const modal = bootstrap.Modal.getInstance(modalEl);
  modal?.hide();
  
}
