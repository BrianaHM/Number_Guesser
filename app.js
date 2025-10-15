var greeting = ["Welcome weary soul, today we will decide your fate through a game.", "HELLO, PREPARE TO BE TESTED FOR YOUR SOUL!!!!", "GREETINGS MORTAL, WELCOME TO THE FIGHT FOR YOUR LIFE!!!", "Hello tiny human, welcome to the Dragon's Den where you must play a game to win your life.", "Hi, I'm a duck! Come play my game.....FOR YOUR SOUL!!!!!!"]
var death = Math.floor(Math.random() * 4)
console.log(greeting [death]);
alert(greeting [death])




var t = 0;
var w = 0;
do  {
    do{
        var mortal = Math.floor(Math.random() * 100000) - 100000.65
        console.log(mortal);
        var snake = prompt ("TO PLAY THIS GAME YOU CHOOSE A NUMBER FROM -100000 TO 100000. IF YOU GUESS CORRECT YOU MAY LIVE AND KEEP YOUR SOUL. IF YOU ARE WRONG...well...HEHEHEHEHEHE!!!!!... (I was told by my lawyers that if you wish to exit the game, just press r. But you wouldn't, would you?)");
    } while (snake == null || snake.length < 1 || snake < -100000|| snake > 100000  ||isNaN(snake) && snake != "r")
    if (snake == mortal){
        t++
        console.log("You win!!!")
         do{
        var win = prompt ("NOOOOOOOOOOOOOOOOOOOO!!!!!!!!!! I guess..you have won the game. You get to keep your soul and your life. WOULD YOU LIKE TO PLAY AGAIN?! I've won " + w+ " times and you have won "+ t+ " times.  ENTER 'y' FOR YES AND 'n' FOR NO!!!");
         } while(win == null || win.length < 1 || win != "y" && win != "n")
        
     
        if( win == "y"){
            console.log("AGAIN?!")
            alert("AGAIN?! Okay...I guess. You're kinda crazy though. You have already won " +t+ " times but okay.")
            console.log("Your wins = " + t);
            console.log("My wins = " + w);
        }
        else if (win == "n"){
            console.log("You have won "+t+" times.")
            alert("You have won "+t+" times. I've  personally bested you " + w+ " times .It's a good idea that you left while you were still ahead. Who knows what could have happened if you didn't.")
            console.log("Your wins = " + t);
            console.log("My wins = " + w);
            break;
        }
        
    
   }
   else if (snake == "r"){
       alert("FINE!!!!! Have it your way, party pooper!")
       console.log("Fine have it your way, party pooper!")
        console.log("Your wins = " + t);
            console.log("My wins = " + w);
            break;
   }
    else if ( snake != mortal && snake != "r"){
        w++
        alert ("WHAHAHAHAHHAHHAHHAHHAHHAHHA!!!!! YOU HAVE LOST THE GAME AND FORFEITED YOUR SOUL TO ME!!!!!! I HAD GUESSED "+mortal+ " WHILE YOU FOOLISHLY GUESSED "+snake+ " SUFFER FOR YOUR FOOLISHNESS!!!!!!!!!! You have won "+ t+ " times.");
        console.log("WHAHAHAHAHHAHHAHHAHHAHHAHHA!!!!! YOU HAVE LOST THE GAME AND FORFEITED YOUR SOUL TO ME!!!!!! I HAD GUESSED "+mortal+ " WHILE YOU FOOLISHLY GUESSED "+snake+ " SUFFER FOR YOUR FOOLISHNESS!!!!!!!!!!");
       do{
        var lose = prompt ("WOULD YOU LIKE TO TRY AGAIN FOR YOUR SOUL?! YES = 'y' AND NO = 'n' !!!!!");
         } while(lose == null || lose.length < 1 || lose != "y" && lose != "n")
         
           if( lose == "y"){
            console.log("AGGGGGGGAAAAAAAIIIINNNNNN!!!! WAHHAHAHHAHAHHAHA!!!")
            alert("Not going down without a fight I see! I LOVE THAT!!!! You've won "+ t +" times. I have won " + w+ " times.")
            console.log("Your wins = " + t);
            console.log("My wins = " + w);
        }
         else if (lose == "n"){
            console.log("You have won "+t+" times.")
            alert("You have won "+t+" times. I have won " +w+ " times. You have now forfeited your soul for eternity. Have a GOOD day! ")
            console.log("Your wins = " + t);
            console.log("My wins = " + w);
            break;
        }
    }
    

}while( win != "n" && lose != "n")
