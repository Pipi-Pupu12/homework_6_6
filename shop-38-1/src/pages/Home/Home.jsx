import CategoryComponent from "../../components/CategoryComponent/CategoryComponent";
import { useCategoryStore } from "../../store/store";
import Preloader from "../../components/preloader/preloader"; 
import { useEffect } from "react";

const Home = () => {
    const categories = useCategoryStore(s => s.categories);
    const getCategories = useCategoryStore(s => s.getCategories);

    useEffect(() => {
        getCategories();
    }, []);

    
    if (categories.length === 0) {
        return <Preloader />;
    }

    return (
        <main>
            {categories.map(item => (
                <CategoryComponent 
                    key={item}
                    category={item}
                    limit={4}
                />
            ))}   
        </main>
    );
}

export default Home;