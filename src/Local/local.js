
export const setData = (item) => {
    localStorage.setItem("item",JSON.stringify(item))
}

export const getData = () => {
    const data = localStorage.getItem("item")
     return data ? JSON.parse(data) : [];
}
