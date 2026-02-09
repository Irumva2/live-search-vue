<script setup>




const name = ref("");
const students = ref(["Roger","caella","Kylo","Muhire","Aime"]);
onUpdated(function () {
    console.log("Updated students:", students.value);
</script>