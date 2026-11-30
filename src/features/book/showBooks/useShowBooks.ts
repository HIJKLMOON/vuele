import { ref } from "vue";

interface Book {
  name: string;
  cover?: File;
  pageNumber: number;
}

const useShowBooks = () => {
  /** 获取文件 */
  const getFile = (e: Event): File | null | undefined => {
    const files = (e.target as HTMLInputElement).files;
    return files?.item(0);
  };

  const processFile = (file: File) => {
    /** 输入文件 URL */
    return ref(URL.createObjectURL(file));
  };

  const bookList = ref<Book[]>([
    { name: "asfadsaf", cover: undefined, pageNumber: 42 },
  ]);
  return { bookList, getFile, processFile };
};

export default useShowBooks;
