import { useEffect, useState, useRef } from "react";
import { imageIcon, plusIcon, deleteIcon } from "../assets/icons";
import "../styles/blogWrite.css";
import { Section } from "../components";
import { getSignature, uploadToCloudinary } from "../utils/imageUtils";
import { getStoredUser } from "../utils/userUtils";
import { toast } from "react-toastify";
import { blogBodyProviders } from "../constants/enums";
import { useDispatch, useSelector } from "react-redux";
import { createBlog } from "../features/blog/blogSlice";
import { Loader } from "../components";
import { useNavigate } from "react-router-dom";
import { blogReset } from "../features/blog/blogSlice";

const BlogWrite = () => {
  const [sectionsState, setSectionsState] = useState({
    count: [[0, blogBodyProviders.SECTION]],
    currentSection: null,
  });
  const [sectionText, setSectionText] = useState({
    section0: "",
  });
  const [loading, setLoading] = useState(false);
  const user = getStoredUser();
  const [blogState, setBlogState] = useState({
    title: "",
    description: "",
  });
  const uploadRef = useRef();

  const { isLoading, message, isSuccess, isError } = useSelector(
    (state) => state.blog
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const sectionKeys = Object.keys(sectionText);

  useEffect(() => {
    dispatch(blogReset());

    if (isSuccess) {
      toast.success("Your blog was uploaded successfully!");

      navigate("/blogs");
    }
    if (isError) {
      toast.error(message);
    }

    dispatch(blogReset());
  }, [isSuccess, isError, message]);

  const publishBlog = async () => {
    if (blogState.title.length < 3 || blogState.description.length < 3) {
      return toast.error("Please enter the title and description properly");
    }
    // @TODO: bug is in line 42 fix that okay.
    if (
      sectionKeys.length === 0 ||
      sectionText[sectionKeys[sectionKeys.length - 1]].length < 10
    ) {
      return toast.error("Please fill out the previous sectin properly");
    }

    setLoading(true);

    let body = [];

    for (const key of sectionKeys) {
      if (
        sectionsState.count[sectionKeys.indexOf(key)][1] ===
        blogBodyProviders.SECTION
      ) {
        body.push(
          `${blogBodyProviders.SECTION_SYMBOL}${blogBodyProviders.SECTION_SPLIT}${sectionText[key]}`
        );
      } else {
        const picture_url = await getCloudinaryUrl(sectionText[key]);

        body.push(
          `${blogBodyProviders.IMAGE_SYMBOL}${blogBodyProviders.SECTION_SPLIT}${picture_url}`
        );
      }
    }
    console.log("Body is", body);
    let firstImage = null;
    body.forEach((section) => {
      if (section.startsWith(blogBodyProviders.IMAGE_SYMBOL)) {
        firstImage = section.split(blogBodyProviders.SECTION_SPLIT)[1];
        return;
      }
    });

    body = body.join(blogBodyProviders.STR_JOIN_SYMBOL);
    console.log(body);

    await dispatch(
      createBlog({
        title: blogState.title,
        description: blogState.description,
        image: firstImage,
        body: body,
      })
    );

    setLoading(false);
  };

  const getCloudinaryUrl = async (file) => {
    try {
      const { timestamp, signature, cloudName, apiKey, folder } =
        await getSignature(user.token);
      const picture_url = await uploadToCloudinary(
        file,
        apiKey,
        timestamp,
        signature,
        folder,
        cloudName
      );

      return picture_url;
    } catch (error) {
      return toast.error(error);
    }
  };

  const setValues = (e) => {
    setSectionText((prev) => ({
      ...prev,
      [e.target.name]: e.target.value.trim(),
    }));
  };

  const onChange = (e) => {
    setBlogState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSectionFocus = (count) => {
    setSectionsState((prev) => ({ ...prev, currentSection: count }));
  };

  useEffect(() => {
    console.log(sectionsState);
    console.log(sectionText);
  }, [sectionsState, sectionText]);

  const addSection = () => {
    const lastElementSections =
      sectionsState.count[sectionsState.count.length - 1];

    if (
      sectionKeys.length === 0 ||
      sectionText[sectionKeys[sectionKeys.length - 1]].length < 10
    ) {
      return toast.error("Please fill out the previous section properly first");
    }

    setSectionsState((prev) => ({
      ...prev,
      count: [...prev.count, [prev.count.length, blogBodyProviders.SECTION]],
    }));

    setSectionText((prev) => ({
      ...prev,
      [`section${Object.keys(prev).length}`]: "",
    }));
  };

  const onUpload = async () => {
    const file = uploadRef.current.files[0];

    setSectionText((prev) => ({
      ...prev,
      [`${blogBodyProviders.SECTION}${Object.keys(prev).length}`]: file,
    }));

    setSectionsState((prev) => ({
      ...prev,
      count: [...prev.count, [prev.count.length, blogBodyProviders.IMAGE]],
    }));
  };

  const deleteSection = () => {
    if (sectionsState.currentSection === 0) {
      return toast.error("Can't delete the first section");
    }
    const keyToDelete = `${blogBodyProviders.SECTION}${sectionsState.currentSection}`;

    setSectionText((prev) => {
      const { [keyToDelete]: deleted, ...rest } = prev;
      return rest;
    });

    setSectionsState((prev) => ({
      count: prev.count.filter(
        (count) => count[0] !== sectionsState.currentSection
      ),
      currentSection: null,
    }));
  };

  const addImage = () => {
    uploadRef.current.click();
  };

  return (
    <section className="container blogWrite">
      <div className="writeContainer">
        <input
          type="text"
          placeholder="Enter Title"
          className="title"
          name="title"
          onChange={onChange}
        />
        <input
          ref={uploadRef}
          type="file"
          accept="image/*"
          className="input imageInput"
          placeholder="Edit Image"
          onChange={onUpload}
        />

        <div className="sideActions ">
          <div>
            <img
              src={plusIcon}
              alt="+"
              className="blogActions lightHover"
              onClick={addSection}
            />
            <img
              src={imageIcon}
              alt="img"
              className="blogActions lightHover"
              onClick={addImage}
            />

            <img
              src={deleteIcon}
              alt="delete"
              className="blogActions lightHover"
              onClick={deleteSection}
            />
          </div>
        </div>

        <input
          type="text"
          name="description"
          placeholder="Enter the description"
          className="description"
          onChange={onChange}
        />
        {sectionsState.count.map((count, index) => (
          <Section
            key={`Section${index}`}
            onChange={setValues}
            count={count}
            onFocus={onSectionFocus}
            type={{
              type: count[1],
              file: sectionText[Object.keys(sectionText)[index]],
            }}
          />
        ))}
      </div>

      <div className="publishButtons">
        <button className="button" onClick={publishBlog}>
          {loading || isLoading ? <Loader /> : "Publish"}
        </button>
      </div>
    </section>
  );
};

export default BlogWrite;
