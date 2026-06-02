import {useRef, useState} from "react";

interface TaskProps{
    children:string;
    position:number;
    remove:(index:number) => void;
    edit: (index:number, value:string)=> void;
}

const Task = ({children,remove,position, edit}:TaskProps) => {
    const [isEdditing, setIsEdditing] = useState(false)
    const textId =useRef<HTMLTextAreaElement>(null);
    const handleClickEdit = () => {
        setIsEdditing(true)
    }
    const handleClickRemove = () => {
        remove(position);
    }

    const handleClickSave = () => {
        edit(position,textId.current!.value)
        setIsEdditing(false);
    }

    if (isEdditing) {
        return (
            <div className={'box'}>
                <textarea ref={textId}>{children}</textarea>
                <button onClick={handleClickSave} className={'btn success'}>Save</button>
            </div>
        )
    } else {

        return (
            <div className={'box'}>
                <div>{children}</div>
                <button onClick={handleClickEdit} className={'btn light'}>Edit</button>
                <button onClick={handleClickRemove} className={'btn red'}>Remove</button>
            </div>
        )
    }
}

export default Task;