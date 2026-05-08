//interface mechanism
interface Mediaplayer{
    play():void;
    pause():void;
}

class Musicplayer implements Mediaplayer{
    play() {
        return console.log("Music plays")
    }
    pause() {
        return console.log("Music paused")
    }
}

const myPlayer = new Musicplayer();
myPlayer.play();
myPlayer.pause();

//abstract mechanism
//abstract class tke instance create kora jai na
//child class create kora lagbe

abstract class Videoplayer {
    abstract play():void;
    abstract pause():void
}

class VLC extends Videoplayer{
   play() {
        return console.log("Video plays")
    }
    pause() {
        return console.log("Video paused")
    }
}

const vlcPlayer1 = new VLC();
const vlcPlayer2 = new VLC();

vlcPlayer1.pause();
vlcPlayer2.play();