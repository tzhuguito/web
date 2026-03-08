function interet(Id){
    var image;
    
    if (Id == "F1"){
        image="F1.avif";
    }
    else if (Id == "Foot"){
        image= "foot.jpg";
    }
    else if (Id == "Esport"){
        image = "fncs.jpg";
    }

    document.getElementById("monImage").src= image;
}