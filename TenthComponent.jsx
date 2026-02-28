function TenthComponent() {
    let arrays1=[1,2,3,4,5];
    let object=[{
       id:1,
      name:"vaishnavi",
        age:60,
        height:5.6
    },
    {
     id:2,
      name:"vaishu",
        age:50,
        height:8.9
    },

]
    //lists in react will be rendered using the map function which consist of unique keys so that react tracks the elemts that are updated and re-rendered only those elements instead 
    // of re-rendering the whole list and this is the main reason why we use keys in react lists
    //generally in html and js we use orderedlist and unorderedlist to render the lists but in react
    //  we can use any html element to render the list and we can also use the map function to render the
    //  list and we can also use the key prop to give unique keys to each element in the list 
    return (
        <div>
            <h1>this is tenth component</h1>
            <p>{arrays1.map((item,key)=><h2 key={key}>{item}</h2>)}</p>
            <p>{object.map((key,ele)=><h2 key={ele.id}>{ele.name},{ele.age}</h2>)}</p>
        </div>
    )
}
export default TenthComponent
