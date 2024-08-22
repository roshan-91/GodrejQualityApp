export function Length (stringData) {
  if (stringData === undefined) {
    return 0
  }
  if (stringData === null) {
    return 0
  }
  return stringData.length
}

export function GetMinifiedString (stringData, length) {
  const lengthOfSource = Length(stringData)
  if (lengthOfSource <= length) {
    return stringData
  }

  return stringData.substring(0, length - 1) + '...'
}
export const convertToArray = inputString => {
  if (!inputString || inputString == undefined) {
    return []
  }

  if (inputString.includes(', ')) {
    return inputString.split(', ').map(item => ({title: item}))
  } else {
    return [{title: inputString}]
  }
}

export const extractFileName = filePath => {
  const pathComponents = filePath.split('/')

  const fileName = pathComponents[pathComponents.length - 1]

  return fileName
}

export const stringValidator = val => {
  console.log(val)

  return val !== undefined && val !== null && val !== '' && val !==0
}
