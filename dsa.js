const arr=[
    {id:1, value:50},
    {id:2, value:60},
    {id:3, value:70},
    {id:4, value:80}
]

const arr2=[
    {id:1, value:80},
    {id:2, value:70},
    {id:3, value:60},
    {id:5, value:50}
]

function merge(arr1, arr2) {
    const map = new Map();

    [...arr1, ...arr2].forEach(item => {
        if (map.has(item.id)) {
            const existing = map.get(item.id);
            if (item.value > existing.value) {
                map.set(item.id, item);
            }
        } else {
            map.set(item.id, item);
        }
    });

    return Array.from(map.values());
}

const result = merge(arr, arr2);
console.log(result);