"use server"

export interface FormData {
    name: string,
    whatsapp: string,
}

export async function submitToSheet(formData: FormData) {
  // Capture local Penang time for the submission
  const date = new Date().toLocaleString('en-MY', { timeZone: 'Asia/Kuala_Lumpur' });

  try {
    const response = await fetch('https://sheetdb.io/api/v1/ku3gqxgrts6i6', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        data: [
          {
            "id": "INCREMENT",
            "name": formData.name,
            "whatsapp": formData.whatsapp,
            "date": date
          }
        ]
      })
    });

    if (!response.ok) throw new Error('Failed to save to SheetDB');
    console.log("Submited successfuly.")
    return { success: true };
    
  } catch (error) {
    console.error('Submission Error:', error);
    return { success: false };
  }
}
