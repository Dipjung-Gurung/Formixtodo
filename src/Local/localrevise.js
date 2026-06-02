export const setData = (items) => {
    localStorage.setItem("forms",JSON.stringify(items))
}

export const getData = () => {
    const data = localStorage.getItem("forms")
    return data ? JSON.parse(data) : []
}