<script setup>




const name = ref("");
const students = ref(["Roger","caella","Kylo","Muhire","Aime"]);
onUpdated(function () {
    console.log("The state is changedn to ", name.value);
    if(name.value.length !== 0) {
        students.value
        students.toLowerCase().includes(name.value.toLowerCase());
    } else{
        students.value=["Roger","Caella","Kylo","Muhire","Aime"];
        //onUpdated(()=>{})
</script>