<template>
    <h1>TICK TACK GAME</h1>
    <ol>
        <li v-for="name in names">{{ name }}</li>
    </ol>

    <div class="container">
    <div class="square" v-for="cell in 81"</div>
    </div>
</template>
<style scoped>
.square{
    border:2px grey solid;
}
.container{
    height: 200px;
    width:200px;
    display:grid;
    grid-template-columns: repeat(9,1fr);
    gap:2px;
    border:5px solid pink;
    padding:2px
}
.square:nth-child(even){
    background-color: aqua;

}


container{
    
}
</style>
<script setup>
const names = [ 
"Japhet",
"Johan",
"Joanna",
"Jean",
"Jules",
"Junior",
"caella",
"Heritier",
];
</script>
<style scoped>

</style>