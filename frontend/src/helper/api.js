import { customAxios } from './Interceptor'
export const HttpGet = (url) => {
  return customAxios
    .get(url)
    .then(response => {
      return response.data
    })
    .catch(error => {
    //   if (isInternetOnline || error?.message == 'Network Error') {
    //     errorNotificationMessage('Not Connected! Internet connection offline')
    //   }
      return error
    })
}

export const HttpPost = (url, data = {}) => {
  return customAxios
    .post(url, data)
    .then(response => {
      return response.data
    })
    .catch(error => {
    //   if (isInternetOnline || error?.message == 'Network Error') {
    //     errorNotificationMessage('Not Connected! Internet connection offline')
    //   }
      return error
    })
}
