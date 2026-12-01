type itemId= string | number
type itemCategory= 'electronics' | 'books' | 'personal'
enum itemStatus {
    Lost= 'LOST',
    Found='FOUND',
    Returned='RETURNED'
}
type lostItemStatus= 'LOST'|'FOUND'|'RETURNED'

// variable using explicit type annotation
let age:number=20

// variable using type inference
let username = 'Karim'

interface LostItem {
    id:itemId,
    name:string,
    category:itemCategory,
    status:lostItemStatus,
    description?:string,
    readonly reportedAt:Date
}

let item1:LostItem={
    id:1,
    name:'Iphone 19',
    category:'electronics',
    status:'LOST',
    description:"it's color is black",
    reportedAt:new Date("2026-11-29")
}

let item2:LostItem={
    id:"2",
    name:'Iphone 20',
    category:'electronics',
    status:'LOST',
    description:"",
    reportedAt:new Date("2026-11-28")
}

function reportItem(id:itemId,name:string,category:itemCategory,status:lostItemStatus='LOST'):LostItem{

    return{
        id:id,
        name:name,
        category:category,
        status,
        reportedAt:new Date()
        
    }

}

function findItem(items:LostItem[],id:itemId):LostItem|undefined{
    let item= items.find((item:LostItem)=>{return item.id==id})
    return item
    
}

let lostItems:LostItem[]=[item1,item2]

let itemLocation:[string,number]=['Building 5',5]

console.log(itemLocation)


function getItemByID(id:itemId){
    if(id && typeof id === "string" ){
        id=parseInt(id)
        console.log(lostItems[id])
    }
    else if(id && typeof id === "number" ){
        console.log(lostItems[id])
    }
}

function wrapInResponse<T>(data: T,message:string){
  return {
    success:message,
    data
  };
}

wrapInResponse<LostItem[]>(lostItems,'items retrived succesfully')

wrapInResponse<LostItem>(item1,'item retrived succesfully')


function updateItem(item:LostItem,itemChanges:Partial<LostItem>):LostItem{
    return {
        ...item,
        ...itemChanges
    }
}

class RescueTeam {
    constructor(
        public readonly name:string,
        private reportedItems:LostItem[]

    ){}

    addLostItem(item:LostItem) {
        this.reportedItems.push(item)
        
    }

    getReportedItems(){
        return wrapInResponse<LostItem[]>(this.reportedItems,'reported items retrived succesfully')
    }

}