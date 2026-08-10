const API_URL = 'http://localhost:8095'

export const loginCustomer = async (emailId, password) => {
  const credentials = btoa(`${emailId}:${password}`)

  const response = await fetch(`${API_URL}/cea/customers`, {
    method: 'GET',
    headers: {
      Authorization: `Basic ${credentials}`,
    },
  })

  return {
    response,
    credentials,
  }
}

export const registerCustomer = async (customerData) => {
  const response = await fetch(`${API_URL}/cea/customers`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(customerData),
  })

  const result = await response.text()

  return {
    response,
    result,
  }
}