import { ref } from "vue";

const useChangeName = () => {
  const friend = ref("John");
  const onDisabled = ref(false);
  const data = {
    id: "John",
    title: "Friend",
  };

  const changeName = () => {
    friend.value = friend.value === "Tom" ? "John" : "Tom";
  };

  return { friend, onDisabled, changeName, data };
};
export default useChangeName;
