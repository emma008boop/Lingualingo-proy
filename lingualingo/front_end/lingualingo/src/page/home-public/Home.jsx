import styles from "./Home.module.css"
import buttons from "../../components/home-buttons/Buttons.module.css";
import us from "./Us.module.css" 
import { Link } from "react-router-dom"
import usInfoStyles from "./usInfoStyles.module.css"
import { useFadeUp } from "../../hooks/useFadeUp"

function Home(){
    const addToRefs = useFadeUp();

    return(
        <>  
            <div className={styles.home}>
                <div className={styles.animatedScrollBackground}>
                    <div className={styles.landscape}></div>
                    <div className={styles.palmContainer}>
                        <div className={`${styles.palm} ${styles.palm1}`} />
                        <div className={`${styles.palm} ${styles.palm2}`} />
                    </div>
                </div>
                <div className={styles.container}>
                    <div className={styles.dog}></div>
                    <h1 className={styles.tittle}>LinguaLingo</h1>

                    <p className={styles.textMobile}>Our platform creates tailored study plans based on your goals and level, helping you learn efficiently and progress with confidence.</p>
                    <p className={styles.textDesktop}>Our platform uses artificial intelligence to create custom learning plans designed specifically for you. Whether you are a beginner or looking to improve your skills, our AI adapts to your goals, level, and pace, helping you learn more efficiently and confidently. Learn languages in a smarter, more flexible way—anytime, anywhere.</p>
                    
                    <Link to="/sign-up" className={`${buttons.register} ${buttons.up} ${styles.homeButton}`}>
                        <span className={buttons.text}>Sign-Up</span>
                    </Link>
                </div>
            </div>
            <section className={usInfoStyles.homeInfoContainer}>
                <div className={usInfoStyles.titleContainer}>
                    <h2 ref={addToRefs} className={usInfoStyles.titleInfo}>We fit the education into you</h2>
                </div>
                    <div ref={addToRefs} className={`${usInfoStyles.card} ${usInfoStyles.card1}`}>
                        <div className={`${usInfoStyles.cardImage} ${usInfoStyles.image1}`}></div>

                        <div className={usInfoStyles.cardTextContainer}>
                            <h3 className={usInfoStyles.cardTitle}>Perzonalized study plan</h3>
                            <p className={usInfoStyles.descripticeParagraph}>Test your current knowledge with a quick quiz and receive a personalized 4-week IA-Enhance study plan.</p>
                        </div>
                    </div>
                    <div ref={addToRefs} className={`${usInfoStyles.card} ${usInfoStyles.card2}`}>
                        <div className={`${usInfoStyles.cardImage} ${usInfoStyles.image2}`}></div>

                        <div className={usInfoStyles.cardTextContainer}>
                            <h3 className={usInfoStyles.cardTitle}>We prioritize your goals</h3>                        
                            <p className={usInfoStyles.descripticeParagraph}>According to your goals our plan will include words related to it</p>
                        </div>
                    </div>
                    <div ref={addToRefs} className={`${usInfoStyles.card} ${usInfoStyles.card3}`}>
                        <div className={`${usInfoStyles.cardImage} ${usInfoStyles.image3}`}></div>

                        <div className={usInfoStyles.cardTextContainer}>
                            <h3 className={usInfoStyles.cardTitle}>Practice your writting/speaking/listening skills</h3>
                            <p className={usInfoStyles.descripticeParagraph}>The personalized study plan includes activities designed to improve these skills.</p>
                        </div>
                    </div>
            </section>
        </>
    );
}
export default Home;
 {/* <div className={us.usContainer}>
                <div className={`${us.cardsContainers} ${us.cardOne}`}>
                    <h2 className={us.tittle}>Perzonalized study plan</h2>
                    <p className={us.descriptiveParagraph}>Test your current knowledge with a quick quiz and receive a personalized 4-week IA-Enhance study plan.</p>
                </div>
                <div className={`${us.cardsContainers} ${us.cardTwo}`}>
                    <h2 className={us.tittle}>We prioritize your goals</h2>
                    <p className={us.descriptiveParagraph}>According to your goals our plan will include words related to it.</p>
                </div>
                <div className={`${us.cardsContainers} ${us.cardThree}`}>
                    <h2 className={us.tittle}>Practice your writting/speaking/listening skills</h2>
                    <p className={us.descriptiveParagraph}>The personalized study plan includes activities designed to improve these skills.</p>
                </div>
                <div className={us.image}></div>
            </div> */}