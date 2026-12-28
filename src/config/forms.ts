// Defina aqui o e-mail destinatário ou o identificador confirmado pelo FormSubmit.
export const formSubmitRecipient: string = 'marcos@alumemarketing.com.br';

export const formSubmitAction = formSubmitRecipient.trim()
    ? `https://formsubmit.co/${formSubmitRecipient.trim()}`
    : undefined;
