import React from 'react';
import { useRouter } from 'next/router';
import MakerForm from '../../components/MakerForm';

const EditPage: React.FC = () => {
  const router = useRouter();
  const token = Array.isArray(router.query.token) ? router.query.token[0] : router.query.token;

  return <MakerForm token={token} />;};

export default EditPage;