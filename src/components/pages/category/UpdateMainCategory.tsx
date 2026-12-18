/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Button, CircularProgress, Grid, Paper } from '@mui/material';
import FormHeader from '../../utils/FormHeader';
import ReusableForm from '../../../shared/ReusableFrom';
import type { FieldValue } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import {
  useSingleMainCategoryQuery,
  useUpdateMainCategoryMutation,
} from '../../../redux/features/category/category-api';
import Loader from '../../../shared/Loader';
import { useToast } from '../../utils/tost-alert/ToastProvider';
import TextInput from '../../utils/input-fields/TextInput';
import RadioInput from '../../utils/input-fields/RadioInput';
import { useAppSelector } from '../../../redux/hooks';
import { useGetImageByIdQuery } from '../../../redux/features/gallery/image-api';
import { Add } from '@mui/icons-material';
import { useState } from 'react';
import ReusableDrawer from '../../../shared/ReusableDrawer';
import Images from '../../gallery/Images';

export default function UpdateMainCategory() {
  const { slug } = useParams();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [mainImageDrawerOpen, setMainImageDrawerOpen] = useState(false);

  const selectedId = useAppSelector((state) => state?.selectedId?.selectedId);
  const { data: image, isLoading: isImageLoading } = useGetImageByIdQuery(selectedId || null);
  const { data, isLoading } = useSingleMainCategoryQuery(slug ?? '');
  const [updateMainCategory, { isLoading: updating }] = useUpdateMainCategoryMutation();

  // console.log(data);

  const handleSubmit = async (formData: FieldValue<any>) => {
    try {
      await updateMainCategory({
        slug: data?.data?.slug,
        name: formData?.name,
        image: selectedId ? selectedId : data?.data?.image?._id,
        isActive: formData?.isActive,
      }).unwrap();

      showToast({
        message: 'Main Category updated successfully!',
        type: 'success',
        duration: 3000,
        position: { horizontal: 'right', vertical: 'top' },
      });

      navigate(-1);
    } catch (error: any) {
      showToast({
        message: error?.data?.message || 'Failed to update main category.',
        type: 'error',
      });
    }
  };

  if (isLoading) return <Loader />;

  return (
    <Box mt={2}>
      <Paper elevation={2} sx={{ p: { xs: 2, sm: 3, md: 4 }, borderRadius: 2 }}>
        <FormHeader title="Update Main Category" subTitle="Provide your proper information" />

        <ReusableForm
          onSubmit={handleSubmit}
          defaultValues={{
            name: data?.data?.name || '',
            isActive: data?.data?.isActive,
          }}
        >
          <Grid container spacing={3} mt={2}>
            {/* Image Section */}
            <Grid size={{ xs: 12 }}>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                  mb: 2,
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 2,
                  }}
                >
                  {isImageLoading ? (
                    <Loader />
                  ) : selectedId || data?.data?.image ? (
                    <Box
                      sx={{
                        position: 'relative',
                        width: 100,
                        height: 150,
                        borderRadius: 2,
                        overflow: 'hidden',
                      }}
                    >
                      <img
                        src={image?.data?.photo?.url || data?.data?.image?.photo?.url}
                        alt={image?.data?.photoName || 'Selected Image'}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                      />
                      {image?.data?.photoName && (
                        <Box fontWeight={500} fontSize={14} mt={1}>
                          {image?.data?.photoName}
                        </Box>
                      )}
                    </Box>
                  ) : (
                    <Box
                      sx={{
                        flex: 1,
                        py: 4,
                        borderRadius: 1,
                        textAlign: 'center',
                        color: 'text.secondary',
                        border: '1px dashed #ccc',
                        fontSize: 14,
                      }}
                    >
                      No Image Selected
                    </Box>
                  )}
                </Box>

                <Button
                  variant="outlined"
                  onClick={() => setMainImageDrawerOpen(true)}
                  startIcon={<Add />}
                  sx={{ alignSelf: 'flex-start' }}
                >
                  {selectedId ? 'Change Main Image' : 'Add Main Image'}
                </Button>
              </Box>
            </Grid>

            {/* Form Fields */}
            <Grid size={{ xs: 12, md: 6 }}>
              <TextInput name="name" label="Main Category Name" required />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <RadioInput
                name="isActive"
                label="Status"
                options={[
                  { label: 'Active', value: true },
                  { label: 'Inactive', value: false },
                ]}
              />
            </Grid>

            {/* Submit Button */}
            <Grid size={{ xs: 12 }}>
              <Button variant="contained" color="primary" type="submit" size="large">
                {updating ? <CircularProgress size={24} sx={{ color: 'white' }} /> : 'Update'}
              </Button>
            </Grid>
          </Grid>
        </ReusableForm>

        {/* Drawer for Image Selection */}
        <ReusableDrawer
          width="50%"
          open={mainImageDrawerOpen}
          onClose={() => {
            setMainImageDrawerOpen(false);
            return true;
          }}
        >
          <Images selectionMode="single" />
        </ReusableDrawer>
      </Paper>
    </Box>
  );
}
