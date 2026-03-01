export class Item {
    constructor(public title: string, public id: string =  crypto.randomUUID())
     {}
}
