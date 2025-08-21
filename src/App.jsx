import './app.css'
import AppInfo from './components/app-info/app-info'
import SearchPanel from './components/search-panel/search-panel'
import AppFilter from './components/app-filter/app-filter'
import MovieList from './components/movie-list/movie-list'
import MoviesAddForm from './components/movies-add-form/movies-add-form'
import { Component } from 'react'
import {v4 as uuidv4} from 'uuid'


class App extends Component{
    constructor(props){
        super(props)
        this.state = {
        data : [
        {name: 'Empire of Osmon', viewers: 666, favourite:false, like:false , id:1},
        {name: 'King Arthur',     viewers: 555, favourite:false, like:false,  id:2},
        {name: 'Power of Ring',   viewers: 111, favourite:false, like:false,  id:3},
        {name: 'Merlin',          viewers: 222, favourite:false, like:false,  id:4},
        ],
        term:'',
        filter:'all'

    }
}
    
    onDelete = id => {
        this.setState(({data}) => {
            const newArr = data.filter(c=>c.id !== id)

            return{ 
                data:newArr,
            }
        })  
      }

    addForm =  item =>{
        const newItem={name:item.name, viewers:item.viewers, id:uuidv4(), favourite:false, like:false }
        this.setState(({data}) =>({
          data: [...data, newItem],
        }))  
    }

    onToggleProp = (id, prop) =>{
        console.log(prop)
        this.setState(({data})=> ({
            data: data.map(item =>{
                if(item.id===id){
                    return{...item, [prop]: !item[prop]}
                }
                return item
            }),
        }))
    }

    searchHandler = (arr, term) => {
        if(term.length === 0){
            return arr
        }

        return arr.filter(item => item.name.toLowerCase().indexOf(term) > -1)
    }

    filterHandler = (arr, filter) =>{
        switch(filter){
            case 'popular':
                return arr.filter(c => c.like)
                case 'mostViewers':
                    return arr.filter(c => c.viewers > 400 )
                    default:
                        return arr
        }

    }

    updateTermHandler = term => this.setState({ term })
    

    
	updateFilterHandler = filter => this.setState({ filter })

    render(){
        const {data, term, filter} = this.state
        const allMoviesCount = data.length
        const favouriteMoviesCount=data.filter(c => c.favourite).length
        const visibleData = this.filterHandler(this.searchHandler(data, term), filter)
      
        return(
        <div className='app font-monospace'>
            <div className='content'> 
            <AppInfo allMoviesCount={allMoviesCount}  favouriteMoviesCount={favouriteMoviesCount}/> 
            <div className='search-panel'>
            <SearchPanel updateTermHandler={this.updateTermHandler}/> 
            <AppFilter filter={filter} updateFilterHandler={this.updateFilterHandler}/>
            </div>
            <div>
            <MovieList onToggleProp={this.onToggleProp} data={visibleData} onDelete={this.onDelete} />
            <MoviesAddForm addForm={this.addForm} />
            </div>
            </div>
        </div>
        )        
    }
}

export default App